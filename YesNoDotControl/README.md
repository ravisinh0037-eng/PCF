# YesNoDotControl

A reusable Power Apps Component Framework (PCF) control for displaying Dataverse Yes/No fields using coloured dots in Dynamics 365 model-driven apps.

**Author:** Ravisinhparmar

## Overview

YesNoDotControl provides a simple visual representation of Boolean values using coloured dots.

## Features

- **Yes (True):** Green dot.
- **No (False):** Red dot.
- **Null / Unavailable:** Grey dot.
- Lightweight and reusable.
- Designed for Dataverse Two Options fields.
- Compatible with Dynamics 365 model-driven apps.

## Preview

| Dataverse Value | Display |
|---|---|
| Yes | 🟢 Green dot |
| No | 🔴 Red dot |
| Empty | ⚪ Grey dot |

## Technologies Used

- Power Apps Component Framework (PCF)
- TypeScript
- HTML
- Microsoft Dataverse

## Prerequisites

- Node.js and npm
- Power Platform CLI
- Visual Studio Code
- Access to a Dataverse environment

## Build Instructions

Clone the repository:

```powershell
git clone https://github.com/ravisinh0037-eng/PCF.git
```

Navigate to the control folder:

```powershell
cd PCF/YesNoDotControl
```

Install dependencies:

```powershell
npm install
```

Build the control:

```powershell
npm run build
```

Run the local test harness:

```powershell
npm start
```

## Configuration in Dynamics 365

1. Open your Dataverse solution.
2. Add the PCF control to the solution.
3. Import and publish the solution.
4. Open the required model-driven app form.
5. Select a Dataverse Yes/No column.
6. Add `YesNoDotControl` to the field controls.
7. Enable it for the required client.
8. Save and publish the form.

## License

This component is distributed under the MIT License. Refer to the repository's LICENSE file.

## Author

**Ravisinhparmar**

GitHub: https://github.com/ravisinh0037-eng