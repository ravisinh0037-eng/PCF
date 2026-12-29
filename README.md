# Power Apps Component Framework (PCF)

**Author:** Ravisinhparmar

A collection of reusable Power Apps Component Framework (PCF) controls developed for Microsoft Power Platform and Dynamics 365.

## Overview

This repository contains custom PCF controls designed to improve user experience and provide reusable components across multiple Power Platform projects.

## Available Controls

### 1. YesNoDotControl

Displays a coloured dot based on the value of a Dataverse Yes/No (Two Options) field.

**Features**
- Green dot for Yes.
- Red dot for No.
- Grey dot for an empty or unavailable value.
- Designed for Dynamics 365 model-driven apps.
- Reusable across multiple Dataverse projects.

**Technologies**
- Power Apps Component Framework
- TypeScript
- HTML and CSS
- Microsoft Dataverse

**How to use**
1. Download the PCF project.
2. Open the project folder in Visual Studio Code.
3. Install dependencies using `npm install`.
4. Build the control using `npm run build`.
5. Package the control into a Dataverse solution.
6. Import the solution into your Power Platform environment.
7. Open the required model-driven app form.
8. Select a Dataverse Yes/No field.
9. Add YesNoDotControl as the field component.
10. Save and publish the form.

## Development Prerequisites

- Node.js and npm
- Power Platform CLI (PAC CLI)
- Visual Studio Code
- Power Apps Component Framework development environment
- Dataverse environment access for deployment and testing

## Build and Test

```powershell
npm install
npm run build
npm start
```

## Repository Structure

Each PCF control will be maintained in its own independent project folder.

```text
PCF/
├── YesNoDotControl/
├── PercentageInputControl/
├── ContactGridDotControl/
├── README.md
├── .gitignore
└── LICENSE
```

## Contributions

Suggestions, improvements and reusable PCF component ideas are welcome.

## License

This project is licensed under the MIT License. See the LICENSE file for details.

## Author

**Ravisinhparmar**

GitHub: https://github.com/ravisinh0037-eng
