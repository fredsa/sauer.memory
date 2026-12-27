// Package main provides a minimal Go entrypoint required by the App Engine
// Go runtime (see app.yaml) and serves the static site during local development
// via `./run.sh` (`go run .`).
//
// In App Engine production (GAE_ENV=standard), all traffic is served directly
// from App Engine's static edge via the static_files / static_dir handlers in
// app.yaml, so the local file-serving handlers below are not registered.
package main

import (
	"log"
	"net/http"
	"os"
)

func main() {
	port := os.Getenv("PORT")
	if port == "" {
		port = "8080"
	}

	mux := http.NewServeMux()

	// App Engine Standard always sets GAE_ENV=standard in production.
	// Only register file-serving handlers when running in local dev mode.
	if os.Getenv("GAE_ENV") != "standard" {
		registerLocalDevHandlers(mux)
		log.Printf("Local dev mode: listening on http://localhost:%s", port)
	} else {
		// In production, app.yaml serves all static routes directly at the edge.
		// Keep listening on PORT with an empty mux (404) so an instance never
		// crash-loops if App Engine ever starts one unexpectedly.
		log.Printf("Production mode (GAE_ENV=standard): static files served by app.yaml; listening on :%s", port)
	}

	if err := http.ListenAndServe(":"+port, mux); err != nil {
		log.Fatal(err)
	}
}

// registerLocalDevHandlers mirrors the static handlers in app.yaml so the app
// can be run locally via `./run.sh` (`go run .`) without exposing repo files
// such as app.yaml, deploy.sh, run.sh, or main.go.
func registerLocalDevHandlers(mux *http.ServeMux) {
	mux.HandleFunc("GET /{$}", func(w http.ResponseWriter, r *http.Request) {
		http.ServeFile(w, r, "index.html")
	})
	mux.HandleFunc("GET /index.html", func(w http.ResponseWriter, r *http.Request) {
		http.ServeFile(w, r, "index.html")
	})
	mux.HandleFunc("GET /memory.css", func(w http.ResponseWriter, r *http.Request) {
		http.ServeFile(w, r, "memory.css")
	})
	mux.HandleFunc("GET /memory.js", func(w http.ResponseWriter, r *http.Request) {
		http.ServeFile(w, r, "memory.js")
	})
	mux.Handle("GET /images/", http.StripPrefix("/images/", http.FileServer(http.Dir("images"))))
	mux.Handle("GET /sounds/", http.StripPrefix("/sounds/", http.FileServer(http.Dir("sounds"))))
}
