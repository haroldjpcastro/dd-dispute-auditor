/**
 * D&D Free-Time Clock & 46 CFR Part 541 / UIIA Dispute Builder
 * Google Apps Script Web App
 *
 * Serves the 100% browser-local Zero-Upload audit UI via HtmlService.
 * All free-time clock math, statutory defect audits, CSV parsing,
 * dispute letter drafting, and print-to-PDF run client-side.
 */

function doGet() {
  return HtmlService.createHtmlOutputFromFile('index')
    .setTitle('D&D Free-Time Clock & 46 CFR Part 541 Dispute Builder')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1, viewport-fit=cover')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}
