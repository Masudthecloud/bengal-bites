variable "subscription_id" {
  description = "Azure subscription ID"
  type        = string
}
variable "resource_group_name" {
  description = "Name of the Azure resource group"
  type        = string
}

variable "location" {
  description = "Azure region for resources"
  type        = string
  default     = "eastus"
}

variable "app_service_plan_name" {
  description = "Name of the App Service plan"
  type        = string
  default     = "bengalbites-plan"
}

variable "web_app_name" {
  description = "Name of the Web App"
  type        = string
  default     = "bengalbites-app"
}
