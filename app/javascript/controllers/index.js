// Import and register all your controllers from the importmap via controllers/**/*_controller
import { application } from "controllers/application"
import { eagerLoadControllersFrom } from "@hotwired/stimulus-loading"
eagerLoadControllersFrom("controllers", application)

// Mardown Editor
import { MarksmithController } from '@avo-hq/marksmith'
application.register('marksmith', MarksmithController)

import MarksmithToggleController  from "controllers/marksmith_toggle_controller"
application.register("marksmith-toggle", MarksmithToggleController)
