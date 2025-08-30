import { Component } from '@angular/core';
import { CommonModule, CurrencyPipe, DatePipe, NgFor, NgIf } from '@angular/common';
import { NgxPrintModule } from 'ngx-print';

interface LineItem {
  description: string;
  qty: number;
  unitPrice: number;
  taxRate: number; // in %
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, NgFor, NgIf, CurrencyPipe, DatePipe, NgxPrintModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  today = new Date();

  printCSS = {
    'body': {
      'font-family': '"Segoe UI", Tahoma, Geneva, Verdana, sans-serif',
      'color': '#333',
      '-webkit-print-color-adjust': 'exact',
      'print-color-adjust': 'exact'
    },
    '.invoice-container': {
      'margin': '20px auto',
      'max-width': '900px',
      'color': '#333',
      'padding': '20px',
      '-webkit-print-color-adjust': 'exact',
      'print-color-adjust': 'exact'
    },
    '.print-surface': {
      'background': '#fff',
      'padding': '20px',
      'border-radius': '8px',
      '-webkit-print-color-adjust': 'exact',
      'print-color-adjust': 'exact'
    },
    '.page': {
      'position': 'relative',
      'padding': '20px 30px',
      'background': '#fff',
      'border': '1px solid #000', // changed to black for visibility
      'border-radius': '8px',
      '-webkit-print-color-adjust': 'exact',
      'print-color-adjust': 'exact'
    },
    '.toolbar': {
      'display': 'none'
    },
    '.watermark': {
      'position': 'absolute',
      'top': '35%',
      'left': '15%',
      'width': '70%',
      'text-align': 'center',
      'font-size': '0', // hide text
      'background': 'url("data:image/svg+xml;utf8,<svg xmlns=\'http://www.w3.org/2000/svg\' width=\'600\' height=\'200\'><text x=\'50%25\' y=\'50%25\' dominant-baseline=\'middle\' text-anchor=\'middle\' font-size=\'60\' fill=\'%23cccccc\' fill-opacity=\'0.05\' transform=\'rotate(-25, 300, 100)\'>SE INVOICE</text></svg>") no-repeat center',
      'background-size': 'contain',
      'opacity': '0.3',
      'z-index': '0'
    },
    '.header': {
      'display': 'flex',
      'align-items': 'center',
      'margin-bottom': '20px'
    },
    '.header .logo': {
      'flex': '0 0 150px',
      'max-height': '80px',
      'object-fit': 'contain'
    },
    '.header .company-info': {
      'margin-left': '20px'
    },
    '.header .company-info h1': {
      'margin': '0',
      'font-size': '22px',
      'color': '#222'
    },
    '.header .company-info p': {
      'margin': '2px 0',
      'font-size': '13px'
    },
    '.meta': {
      'display': 'flex',
      'justify-content': 'space-between',
      'margin': '20px 0'
    },
    '.meta h2': {
      'margin-bottom': '10px'
    },
    '.meta div': {
      'flex': '1'
    },
    '.meta div:first-child': {
      'margin-right': '40px'
    },
    'table.items thead': {
      'background': '#f8f9fa'
    },
    'table.items td': {
      'background': '#fff'
    },
    'table.items tfoot td': {
      'font-weight': 'bold'
    },
    'table.items tfoot tr.grand td': {
      'background': '#f1f1f1',
      'font-size': '15px'
    },
    '.notes': {
      'margin-top': '20px'
    },
    '.notes h4': {
      'margin-bottom': '5px',
      'font-size': '15px',
      'text-decoration': 'underline'
    },
    '.notes p, .notes li': {
      'font-size': '13px'
    },
    '.signature': {
      'margin-top': '40px',
      'display': 'flex',
      'justify-content': 'flex-end'
    },
    '.sign-box': {
      'text-align': 'center',
      'border-top': '1px solid #444',
      'padding-top': '10px',
      'width': '200px'
    },
    '.sign-line': {
      'border-bottom': '1px dashed #555',
      'margin': '20px 0'
    },
    '.footer': {
      'text-align': 'center',
      'font-size': '12px',
      'color': '#777',
      'margin-top': '30px',
      'border-top': '1px solid #000',
      'padding-top': '10px'
    },
    'table.items td:nth-child(2), table.items td:nth-child(3), table.items td:nth-child(4), table.items td:nth-child(5)': {
      'text-align': 'right'
    },
    '.subtotal-row td, .tax-row td, .grand-total-row td': {
      'font-weight': 'bold'
    },
    '.grand-total-row td': {
      'background-color': '#f2f2f2',
      'font-size': '15px'
    },
    'table.items': {
      'width': '100%',
      'border-collapse': 'separate !important',
      'border-spacing': '0 !important',
      'border': '1px solid #000 !important'
    },
    'table.items th, table.items td': {
      'border-top': '1px solid #000 !important',
      'border-right': '1px solid #000 !important',
      'border-bottom': '1px solid #000 !important',
      'border-left': '1px solid #000 !important',
      'padding': '6px',
      'text-align': 'left'
    },
    'table.items th': {
      'background': '#f2f2f2 !important',
      'font-weight': 'bold'
    }
  };


  company = {
    name: 'Schneider Pvt Ltd',
    address: 'Plot 42, Tech Park, Hyderabad, India',
    gstin: '36ABCDE1234F1Z5',
    email: 'info@boneplus.com',
    phone: '+91 98765 43210',
    logo: 'https://play-lh.googleusercontent.com/9w8EZMeuVJCyfwA7EVXCeg10FzD3GBBSKO67CJ6UcjAF0fD83qSPDaI8R8Iv1pdCc7c' // put your logo in /src/assets/
  };

  invoice = {
    number: 'INV-2025-0829-101',
    date: this.today,
    dueDate: new Date(new Date().setDate(this.today.getDate() + 14)),
    customer: {
      name: 'SE Client Pvt Ltd',
      address: '12 MG Road, Bengaluru, India',
      contact: 'Mr. Rajesh Kumar',
      email: 'rajesh.kumar@seclient.com',
      phone: '+91 91234 56789'
    },
    items: [
      { description: 'Tariff computation fix', qty: 2, unitPrice: 1200, taxRate: 18 },
      { description: 'Nginx reverse-proxy POC', qty: 1, unitPrice: 3500, taxRate: 18 },
      { description: 'Subscription API scaffolding', qty: 1, unitPrice: 2200, taxRate: 18 },
      { description: 'Energy data aggregation refactor', qty: 5, unitPrice: 800, taxRate: 12 }
    ] as LineItem[],
    notes: 'Payment due within 14 days. Late payment may attract additional charges.',
    terms: [
      'Make all payments via NEFT/IMPS to BonePlus Energy Pvt Ltd.',
      'Invoice disputes must be notified within 7 days of receipt.',
      'For support, contact support@boneplus.com.'
    ]
  };

  lineTotal(it: LineItem) {
    const subtotal = it.qty * it.unitPrice;
    const tax = subtotal * (it.taxRate / 100);
    return subtotal + tax;
  }

  subtotal(items: LineItem[]) {
    return items.reduce((s, it) => s + (it.qty * it.unitPrice), 0);
  }

  totalTax(items: LineItem[]) {
    return items.reduce((s, it) => s + (it.qty * it.unitPrice * it.taxRate / 100), 0);
  }

  grandTotal(items: LineItem[]) {
    return this.subtotal(items) + this.totalTax(items);
  }

  watermark = 'SE INVOICE';
}
