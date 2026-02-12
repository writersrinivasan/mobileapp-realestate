// Mock API Service

export interface Project {
    id: string;
    name: string;
    location: string;
    price: string;
    status: 'Selling Fast' | 'Sold Out' | 'New Launch';
    availablePlots: number;
}

export const MOCK_PROJECTS: Project[] = [
    {
        id: '1',
        name: 'Green Valley',
        location: 'North Bangalore',
        price: '₹45 L - ₹80 L',
        status: 'Selling Fast',
        availablePlots: 12,
    },
    {
        id: '2',
        name: 'Sunrise Estate',
        location: 'Whitefield',
        price: '₹1.2 Cr - ₹2.5 Cr',
        status: 'New Launch',
        availablePlots: 45,
    },
    {
        id: '3',
        name: 'Lakeside View',
        location: 'Sarjapur',
        price: '₹60 L - ₹90 L',
        status: 'Sold Out',
        availablePlots: 0,
    }
];

export const fetchProjects = async (): Promise<Project[]> => {
    return new Promise((resolve) => {
        setTimeout(() => resolve(MOCK_PROJECTS), 1000);
    });
};
