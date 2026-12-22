# Convert Garmin Xero Files

> [!CAUTION]
> Work in progress

Convert files from the Garmin Xero Chronograph to something you can import into the [GRT](https://www.grtools.de/).

You can use the tools on https://useyournose.github.io/xeroconv/.

## Compatibility

As Garmin is a big and funny company and my code is fragile, here are the tested versionsof the different fileformats the Xero and Shotview provides.

| filetype | version |
| :---: | :---: |
| `*.fit` | ![Endpoint Badge](https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2Fuseyournose%2Fxeroconv%2Fmain%2Fversion_xero.json) |
| `*.csv` | ![Endpoint Badge](https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2Fuseyournose%2Fxeroconv%2Fmain%2Fversion_shotview_a.json)|
| `*.csv` | ![Endpoint Badge](https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2Fuseyournose%2Fxeroconv%2Fmain%2Fversion_shotview_i.json)| |
| `*.xls` | ![Endpoint Badge](https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2Fuseyournose%2Fxeroconv%2Fmain%2Fversion_shotview_a.json)| |
| `*.xlsx` | ![Endpoint Badge](https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2Fuseyournose%2Fxeroconv%2Fmain%2Fversion_shotview_i.json)| |

## run locally

All commands are executed on the commandline in the folder.

1. install Node.js and bun https://bun.sh (Parcel requires Node.js)
1. run `bun install`
1. run `bun run start`
Parcel will create a local webserver on `http://localhost:1234` where the complete website runs. 

## techstack

https://github.com/  
https://bun.sh/  
https://pages.github.com/  
https://docs.github.com/en/actions  
https://parceljs.org/  

## third party tools

[3rd Party Attributions](third-party-attributions.txt)

| tool | latest release | version in use |
| --- | --- | --- |
| https://www.papaparse.com/ | ![NPM Version](https://img.shields.io/npm/v/papaparse) | ![GitHub package.json prod dependency version](https://img.shields.io/github/package-json/dependency-version/useyournose/xeroconv/papaparse) |
| https://docs.sheetjs.com/docs/  | https://cdn.sheetjs.com/ | ![GitHub package.json prod dependency version](https://img.shields.io/github/package-json/dependency-version/useyournose/xeroconv/xlsx) |
| https://github.com/garmin/fit-javascript-sdk?tab=License-1-ov-file  | ![NPM Version](https://img.shields.io/npm/v/%40garmin%2Ffitsdk) | ![GitHub package.json prod dependency version](https://img.shields.io/github/package-json/dependency-version/useyournose/xeroconv/%40garmin%2Ffitsdk) |
| https://bulma.io/documentation  | ![NPM Version](https://img.shields.io/npm/v/bulma) | ![GitHub package.json prod dependency version](https://img.shields.io/github/package-json/dependency-version/useyournose/xeroconv/bulma) |
| https://fontawesome.com/ | ![NPM Version](https://img.shields.io/npm/v/%40fortawesome%2Ffontawesome-free) | ![GitHub package.json prod dependency version](https://img.shields.io/github/package-json/dependency-version/useyournose/xeroconv/%40fortawesome%2Ffontawesome-free) |
| https://parceljs.org/ | ![NPM Version](https://img.shields.io/npm/v/parcel) | ![GitHub package.json dev/peer/optional dependency version](https://img.shields.io/github/package-json/dependency-version/useyournose/xeroconv/dev/parcel) |
| https://github.com/iamkun/dayjs | ![NPM Version](https://img.shields.io/npm/v/dayjs) | ![GitHub package.json prod dependency version](https://img.shields.io/github/package-json/dependency-version/useyournose/xeroconv/dayjs) |
| https://github.com/dexie/Dexie.js | ![NPM Version](https://img.shields.io/npm/v/dexie) | ![GitHub package.json prod dependency version](https://img.shields.io/github/package-json/dependency-version/useyournose/xeroconv/dexie) |
| https://github.com/chartjs/Chart.js | ![NPM Version](https://img.shields.io/npm/v/chart.js) | ![GitHub package.json prod dependency version](https://img.shields.io/github/package-json/dependency-version/useyournose/xeroconv/chart.js) |
| https://github.com/dumbmatter/fakeIndexedDB | ![NPM Version](https://img.shields.io/npm/v/fake-indexeddb) | ![GitHub package.json prod dependency version](https://img.shields.io/github/package-json/dependency-version/useyournose/xeroconv/dev/fake-indexeddb) |


## building and updating

1. install Node.js and bun https://bun.sh (Parcel requires Node.js)
1. do the `bun install`
1. do the `bun run build`
1. do the `bun run start`

## test with https (required for progressive web apps and filesharing)

If you have git installed

"C:\Program Files\Git\usr\bin\openssl.exe" req  -nodes -new -x509  -keyout localhost.key -out localhost.crt


