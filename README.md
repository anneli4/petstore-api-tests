# Petstore API Tests

Sample API test project for the [Swagger Petstore API](https://petstore.swagger.io).

## Stack

- [Jest](https://jestjs.io) — test runner
- [Axios](https://axios-http.com) — HTTP client

## Setup

```bash
npm install
npm test
```

## What is tested

A single pet lifecycle in order:

1. `POST /pet` — create a pet
2. `GET /pet/:id` — verify it exists
3. `PUT /pet` — update name and status
4. `GET /pet/:id` — verify the update
5. `GET /pet/findByStatus` — verify query parameter filtering
6. `DELETE /pet/:id` — delete the pet
7. `GET /pet/:id` — verify it returns 404 after deletion

## Test Report

## Endpoints tested

- `POST /pet` — peti loomine ning sisendivalideerimise kontroll
- `GET /pet/:id` — olemasoleva ja olematu peti pärimine ID järgi
- `PUT /pet` — olemasoleva peti uuendamine
- `DELETE /pet/:id` — peti kustutamine ning olematu ID kontroll
- `GET /pet/findByStatus` — petide otsimine query-parameetriga staatuse järgi

## Testitud stsenaariumid

- Tavaline lemmiklooma elutsükkel: loomine, päring, uuendamine, filtreerimine, kustutamine
- Negatiivsed testid: olematu ID pärimine ja kustutamine
- Sisendivalideerimise kontroll: API aktsepteerib peti ka siis, kui `name` või `photoUrls` puudub
- Edge case: väga pika nimega peti loomine

## Tähelepanekud
- Petstore API aktsepteerib puuduliku sisendiga peti ja tagastab siiski `HTTP 200`, mis viitab puuduvale serveripoolsele valideerimisele
- Olematu ID päring annab korrektselt `404`
- Testid katavad erinevaid HTTP meetodeid: `GET`, `POST`, `PUT`, `DELETE`
- Testid kasutavad nii path-parameetreid (`/pet/{id}`) kui query-parameetreid (`/pet/findByStatus?status=sold`)


