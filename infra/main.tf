terraform {
  required_providers {
    azurerm = {
      source  = "hashicorp/azurerm"
      version = ">= 3.0.0"
    }
  }
  required_version = ">= 1.1.0"
}

provider "azurerm" {
  features {}
  subscription_id = var.subscription_id
}

module "app_service" {
  source = "./modules/app_service"
  resource_group_name = var.resource_group_name
  app_service_plan_name = var.app_service_plan_name
  web_app_name = var.web_app_name
  location = var.location
  subscription_id = var.subscription_id
}
