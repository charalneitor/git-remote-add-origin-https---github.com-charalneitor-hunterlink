export interface Job {
    id: string;
    title: string;
    company: string;
    posted: string;
    tags: string[];
    salary: number;
    commission: number;
    location: string;
    workplace: string;
}

export const JOBS_MOCK: Job[] = [
    {
        id: '1',
        title: 'Desarrollador Full Stack Senior',
        company: 'Fintech Global Inc.',
        posted: '2026-02-11T09:30:00',
        tags: ['React', 'Node.js', 'Inglés Avanzado'],
        salary: 60000,
        commission: 30,
        location: 'Culiacán Sinaloa',
        workplace: 'Remoto'
    },
    {
        id: '2',
        title: 'Product Designer UX/UI',
        company: 'Airbnb Latam',
        posted: '2026-02-05T09:30:00',
        tags: ['Figma', 'UX Research', 'Design Systems'],
        salary: 45000,
        commission: 30,
        location: 'Mazatlán Sinaloa',
        workplace: 'Presencial'
    },
];
