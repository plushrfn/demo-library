FROM golang:1.25 AS build
WORKDIR /src
COPY go.mod ./
COPY *.go ./
COPY page.html styles.css app.js ./
RUN CGO_ENABLED=0 go build -o /out/library .

FROM gcr.io/distroless/static-debian12:nonroot
COPY --from=build /out/library /library
EXPOSE 8091
ENTRYPOINT ["/library"]
