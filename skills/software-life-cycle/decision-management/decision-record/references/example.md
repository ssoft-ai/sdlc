# Typical decision record

Follow the form of the example below, and replace the content with that of the decision at hand.

````markdown
# DR-12: Invoices are made with WeasyPrint

Accepted by Olga Smirnova on 20 November 2026. Replaces DR-4.

From release 2.0.0 on the service makes the PDF of an invoice from the HTML template, with WeasyPrint. Of what we looked at, it alone keeps every limit.

## Why now

An invoice of 200 lines takes 40 seconds with the reporting library, and the page gives up after 30. The licence of the library ends on 31 March 2027.

## Alternatives

| | 200 lines, at most 5 s | Work, at most 10 days | Print, every field in its place |
|---|---|---|---|
| **WeasyPrint** | 0.8 s | 6 days, estimated | kept, on 3 of 12 templates; two others get a table for their chart |
| ReportLab, the layout written in code | 0.3 s | **12 days**, estimated from 1 template, which took a day | kept, the layout differs, on 1 template |
| Keep the reporting library | **40 s** | none | kept, it is the one of today |

Bold is beyond the limit. The times are of a single invoice, on staging.

## What we accept, what it rests on

- WeasyPrint runs no JavaScript, so some hotels lose the chart on their invoice.
- The image grows by 60 MB, for the libraries WeasyPrint needs.
- The 6 days come from the trial: half a day for each template. If four are not done after the first 3 days, Olga Smirnova decides anew.
- On the last day of a month up to 4 invoices are made at once. If the alarm on 5 seconds comes, the times are measured with that many.

## To do

- [x] Plan the 6 days into release 2.0.0 (CR-31): Elena Volkova
- [ ] Make the invoices of December both ways and compare them, before the library goes: Petr Ivanov
- [ ] Copy the PDFs the library keeps, back to 2021, into the archive of the service: Petr Ivanov
- [ ] Then, before the licence ends, remove the library and its key: Petr Ivanov
````
