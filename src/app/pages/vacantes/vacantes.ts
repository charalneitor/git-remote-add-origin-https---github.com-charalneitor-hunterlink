import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { JOBS_MOCK, Job } from './data/vacantes.mock';

type JobUi = Job & {
    isNew: boolean;
    postedLabel: string;
    commissionAmount: number;
    salaryLabel: string;
};

@Component({
    standalone: true,
    imports: [CommonModule],
    templateUrl: './vacantes.html',
    styleUrl: './vacantes.scss',
})
export class Vacantes {
    // Para que sea estable en local: usa "ahora real"
    private readonly now = new Date();

    jobsUi: JobUi[] = JOBS_MOCK.map(j => {
        const postedDate = new Date(j.posted);

        const isNew = this.isSameDay(postedDate, this.now);
        const postedLabel = this.timeAgo(postedDate, this.now);

        const commissionAmount = Math.round(j.salary * (j.commission / 100));
        const salaryLabel = `$${this.money(j.salary)} MXN`;

        return {
            ...j,
            isNew,
            postedLabel,
            commissionAmount,
            salaryLabel,
        };
    });

    private money(n: number) {
        return n.toLocaleString('es-MX');
    }

    private isSameDay(a: Date, b: Date) {
        return (
            a.getFullYear() === b.getFullYear() &&
            a.getMonth() === b.getMonth() &&
            a.getDate() === b.getDate()
        );
    }

    private timeAgo(from: Date, to: Date) {
        const diffMs = to.getTime() - from.getTime();
        if (diffMs < 0) return 'Hace 0 min'; // por si viene una fecha futura

        const mins = Math.floor(diffMs / (1000 * 60));
        if (mins < 60) return `Hace ${mins} min`;

        const hours = Math.floor(diffMs / (1000 * 60 * 60));
        if (hours < 24) return `Hace ${hours} hora${hours === 1 ? '' : 's'}`;

        const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));
        return `Hace ${days} día${days === 1 ? '' : 's'}`;
    }
}
