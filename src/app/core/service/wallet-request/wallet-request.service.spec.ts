import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';

import { WalletRequestRequest } from '@app/core/models/wallet-request-request-model/wallet-request-request.model';
import { WalletRequestService } from './wallet-request.service';

describe('WalletRequestService', () => {
  it('sends the numbers of the requests to pay, not the rows', () => {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] });
    const rows = [5, 6].map(id => Object.assign(new WalletRequestRequest(), { id, amount: 100 }));

    TestBed.inject(WalletRequestService).administrativePayment(rows).subscribe();

    const http = TestBed.inject(HttpTestingController);
    const { request } = http.expectOne(r => r.url.endsWith('/walletRequest/administrativePaymentAsync'));
    expect(request.body).toEqual([5, 6]);
  });
});
