FROM --platform=$BUILDPLATFORM debian:latest AS builder

ARG TARGETARCH

RUN apt-get update && apt-get install build-essential cmake pkgconf python3 libevent-dev libsqlite3-dev git curl libzmq3-dev jq -y

RUN git clone https://github.com/BitcoinVibe/bitcoin.git /bitcoin

WORKDIR /bitcoin
RUN git checkout ada29f1f772bf4af70558aaa9210eb8ecf89ba49
ENV BITCOIN_PREFIX=/opt/bitcoin

RUN make -C depends NO_LIBEVENT=1 NO_QT=1 NO_SQLITE=1 NO_UPNP=1 NO_ZMQ=1 NO_USDT=1
RUN cmake -B build \
    --toolchain /bitcoin/depends/x86_64-pc-linux-gnu/toolchain.cmake \
    -DCMAKE_CXX_FLAGS_RELWITHDEBINFO="-O2 -g0" \
    -DCMAKE_INSTALL_PREFIX="${BITCOIN_PREFIX}" \
    -DINSTALL_MAN=OFF \
    -DBUILD_TESTS=OFF \
    -DBUILD_BENCH=OFF \
    -DBUILD_GUI=OFF \
    -DBUILD_CLI=ON \
    -DBUILD_DAEMON=ON \
    -DREDUCE_EXPORTS=ON \
    -DWITH_CCACHE=OFF \
    -DWITH_ZMQ=ON \
    -DWITH_BDB=ON

RUN cmake --build build -j"$(nproc)"
RUN cmake --install build
RUN strip "${BITCOIN_PREFIX}/bin/"*

# The packaged daemon must contain every reindex diagnostic.
COPY startos/fatalErrorMessages.json /tmp/fatalErrorMessages.json
RUN set -e; \
    jq -er '.[].message' /tmp/fatalErrorMessages.json > /tmp/fatal-messages; \
    daemon=/bitcoin/build/bin/bitcoind; \
    test -f "$daemon" || { echo "Missing daemon $daemon" >&2; exit 1; }; \
    missing=0; \
    while IFS= read -r m; do \
        grep -aqF -- "$m" "$daemon" || { echo "MISSING FROM $daemon: $m"; missing=1; }; \
    done < /tmp/fatal-messages; \
    [ "$missing" -eq 0 ]

# Runtime stage
FROM debian:stable-slim

ENV BITCOIN_DATA=/root/.bitcoin
ENV BITCOIN_PREFIX=/opt/bitcoin
ENV PATH=${BITCOIN_PREFIX}/bin:$PATH

# curl is load-bearing: the assumeutxo action shells out to it in this image
# to download the UTXO snapshot.
RUN apt-get update && apt-get install -y curl e2fsprogs jq yq libzmq3-dev libevent-dev

COPY --from=builder /bitcoin/build/bin/bitcoind ${BITCOIN_PREFIX}/bin/
COPY --from=builder /bitcoin/build/bin/bitcoin-cli ${BITCOIN_PREFIX}/bin/

ARG ARCH

EXPOSE 8332 8333