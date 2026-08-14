package main

import (
	"fmt"
	"net/http"
	"os"
)

func main() {
	port := os.Getenv("PORT")
	if port == "" {
		port = "3000"
	}
	http.HandleFunc("/", func(w http.ResponseWriter, r *http.Request) {
		fmt.Fprintf(w, "railpack-go branch — no Dockerfile in this repo, Railpack built this. Listening on %s\n", port)
	})
	http.ListenAndServe(":"+port, nil)
}
