import { Controller } from "@hotwired/stimulus"

export default class extends Controller {
  static targets = ["write", "preview"]

  connect() {
    console.log("marksmith-toggle controller connected!");
  }

  toggle(event) {
    const writeButton = this.writeTarget
    const previewButton = this.previewTarget

    // Toggle between the write and preview mode based on the current state
    if (writeButton.classList.contains("active")) {
      previewButton.click()
    } else {
      writeButton.click()
    }
  }
}

