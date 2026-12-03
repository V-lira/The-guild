import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

import {
  Contract,
  ContractStatus,
  CreateContract,
  GuildStats
} from '../models/contract';

@Injectable({
  providedIn: 'root'
})
export class ContractService {
  private readonly http = inject(HttpClient);

  private readonly apiUrl = 'http://localhost:3000';

  getContracts(status?: ContractStatus): Observable<Contract[]> {
    let params = new HttpParams();

    if (status) {
      params = params.set('status', status);
    }

    return this.http.get<Contract[]>(
      `${this.apiUrl}/contracts`,
      { params }
    );
  }

  getContract(id: number): Observable<Contract> {
    return this.http.get<Contract>(
      `${this.apiUrl}/contracts/${id}`
    );
  }

  createContract(data: CreateContract): Observable<Contract> {
    return this.http.post<Contract>(
      `${this.apiUrl}/contracts`,
      data
    );
  }

  updateContract(
    id: number,
    data: Partial<CreateContract>
  ): Observable<Contract> {
    return this.http.put<Contract>(
      `${this.apiUrl}/contracts/${id}`,
      data
    );
  }

  acceptContract(id: number): Observable<Contract> {
    return this.http.post<Contract>(
      `${this.apiUrl}/contracts/${id}/accept`,
      {}
    );
  }

  completeContract(id: number): Observable<Contract> {
    return this.http.post<Contract>(
      `${this.apiUrl}/contracts/${id}/complete`,
      {}
    );
  }

  cancelContract(id: number): Observable<Contract> {
    return this.http.post<Contract>(
      `${this.apiUrl}/contracts/${id}/cancel`,
      {}
    );
  }

  deleteContract(id: number): Observable<{
    message: string;
    contract: Contract;
  }> {
    return this.http.delete<{
      message: string;
      contract: Contract;
    }>(`${this.apiUrl}/contracts/${id}`);
  }

  getStats(): Observable<GuildStats> {
    return this.http.get<GuildStats>(
      `${this.apiUrl}/stats`
    );
  }
}