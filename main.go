package main

import (
	"log"
	"os"

	"github.com/gofiber/fiber/v2"
)

// main starts a tiny local-only web server.
// It serves static files from ./public and does not include game APIs.
func main() {
	app := fiber.New()

	// Serve every file under public/ directly (css, js, vendor files, etc.).
	app.Static("/", "./public")

	// For local development, visiting / should always load index.html.
	app.Get("/", func(c *fiber.Ctx) error {
		return c.SendFile("./public/index.html")
	})

	port := os.Getenv("PORT")
	if port == "" {
		port = "3000"
	}

	address := ":" + port
	log.Printf("Serving static Tetris on http://localhost%s", address)
	if err := app.Listen(address); err != nil {
		log.Fatal(err)
	}
}
