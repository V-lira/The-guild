import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';

import {
  Contract,
  ContractStatus,
  CreateContract,
  GuildStats
} from './models/contract';

import { ContractService } from './services/contract.service';

@Component({
  selector: 'app-root',
  imports: [FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  private readonly contractService = inject(ContractService);

  contracts: Contract[] = [];
  stats: GuildStats | null = null;

  selectedStatus: ContractStatus | '' = '';
  sortBy: 'difficulty' | 'reward' = 'reward';
  sortDirection: 'asc' | 'desc' = 'desc';

  loading = false;
  errorMessage = '';
  successMessage = '';

  newContract: CreateContract = {
    title: '',
    description: '',
    difficulty: 1,
    reward: 100
  };

  ngOnInit(): void {
    this.loadContracts();
    this.loadStats();
  }

  get sortedContracts(): Contract[] {
    return [...this.contracts].sort((a, b) => {
      const first = a[this.sortBy];
      const second = b[this.sortBy];
      
      return this.sortDirection === 'asc'
      ? first - second
      : second - first;
    });
  }

  loadContracts(): void {
    this.loading = true;
    this.errorMessage = '';

    this.contractService
      .getContracts(this.selectedStatus || undefined)
      .subscribe({
        next: (contracts) => {
          this.contracts = contracts;
          this.loading = false;
        },
        error: (error) => {
          this.errorMessage =
            error.error?.message || 'не удалось ниче загрузит, увы';
          this.loading = false;
        }
      });
  }

  loadStats(): void {
    this.contractService.getStats().subscribe({
      next: (stats) => {
        this.stats = stats;
      },
      error: () => {
        this.errorMessage = 'статисткиа не загружена, увы';
      }
    });
  }

  addContract(): void {
    this.errorMessage = '';
    this.successMessage = '';

    this.contractService
      .createContract(this.newContract)
      .subscribe({
        next: () => {
          this.successMessage = 'УСПЕХ!';

          this.newContract = {
            title: '',
            description: '',
            difficulty: 1,
            reward: 100
          };

          this.loadContracts();
          this.loadStats();
        },
        error: (error) => {
          this.errorMessage =
            error.error?.message || 'Не удалось((';
        }
      });
  }

  acceptContract(id: number): void {
    this.contractService.acceptContract(id).subscribe({
      next: () => {
        this.successMessage = 'ПРИНЯТО!';
        this.refreshData();
      },
      error: (error) => this.handleError(error)
    });
  }

  completeContract(id: number): void {
    this.contractService.completeContract(id).subscribe({
      next: () => {
        this.successMessage = 'выполнен! Награда начислена!!';
        this.refreshData();
      },
      error: (error) => this.handleError(error)
    });
  }

  cancelContract(id: number): void {
    this.contractService.cancelContract(id).subscribe({
      next: () => {
        this.successMessage = 'отменено';
        this.refreshData();
      },
      error: (error) => this.handleError(error)
    });
  }

  deleteContract(id: number): void {
    this.contractService.deleteContract(id).subscribe({
      next: () => {
        this.successMessage = 'удалёно';
        this.refreshData();
      },
      error: (error) => this.handleError(error)
    });
  }

  refreshData(): void {
    this.loadContracts();
    this.loadStats();
  }

  changeSort(field: 'difficulty' | 'reward'): void {
    if (this.sortBy === field) {
      this.sortDirection =
        this.sortDirection === 'asc' ? 'desc' : 'asc';
    } else {
      this.sortBy = field;
      this.sortDirection = 'desc';
    }
  }

  private handleError(error: any): void {
    this.successMessage = '';
    this.errorMessage =
      error.error?.message || 'ЕРРОР!';
  }
}