# WhatsApp Quote Widget

A small, dependency-free website demo for previewing a customer enquiry and sending it via WhatsApp. No server account or WhatsApp API payment is required. The demo does not store enquiries; the message is passed to WhatsApp only after the visitor follows the link.

## Run the demo

1. Extract the ZIP and double-click `index.html`.
2. In the browser, enter your own WhatsApp number with country code. Fill in the other fields, preview the result, and click Continue to WhatsApp. Opening the link does not send the message; use Send in WhatsApp yourself if you want to test delivery.

## Test

Run `node --test quote-widget.test.mjs` (Node 18 or newer) to check message encoding, formatting and required fields.

## Before using on a client site

Replace the demo phone field with a configured business number, adapt the service options, and test on Android, iPhone and desktop. Keep any business credentials, customer records and private client code out of the project. The demo is not installed on any live site.

## If you want to make it open source

Review and choose an open-source license before publishing. Create a public GitHub repository such as `whatsapp-quote-widget`, add these source files and the license, explain how to try the demo, and invite real feedback. Maintain it as people start to use it. Publishing a new repository by itself does not qualify you for any grant or promotion.

