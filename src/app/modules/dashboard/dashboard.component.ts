import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../core/services/auth.service';
// import { AuthService } from '../../../core/services/auth.service';

interface PrintKPI {
  title: string;
  value: string;
  trend: string;
  isPositive: boolean;
}

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  kpis: PrintKPI[] = [
    { title: 'Gross Revenue', value: '₹2,48,500', trend: '+12.4% vs last month', isPositive: true },
    { title: 'Pending Receivables', value: '₹42,300', trend: 'Requires attention', isPositive: false },
    { title: 'Agent Commissions', value: '₹31,250', trend: 'Calculated payouts', isPositive: true }
  ];

  constructor(private authService: AuthService) {}

  ngOnInit(): void {}

  onLogout(): void {
    this.authService.logout();
  }
}