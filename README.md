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
5. `DELETE /pet/:id` — delete the pet

## Test Report

## Endpoints tested

 `POST /pet` — loomine, negatiivsed ja edge case'id
 `GET /pet/:id` — päring olemasolevale ja olematule lemmikloomale
 `PUT /pet` — andmete muutmine
 `DELETE /pet/:id` — kustutamine, sh olematu ID
 `GET /pet/findByStatus` — (soovi korral lisa, kui testisid)

## Testitud stsenaariumid

 Tavaline lemmiklooma elutsükkel (loomine, päring, muutmine, kustutamine)

## Tähelepanekud
 Petstore API lubab luua lemmiklooma ka siis, kui nimi või photoUrls puudub (API ei valideeri kõiki välju)
 Olematu ID päring annab korrektselt 404
 Testid katavad erinevaid HTTP meetodeid (GET, POST, PUT, DELETE)


