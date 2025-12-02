export interface SearchItem {
    title: string;
    description: string;
    link: string;
    category: string;
}

export const searchIndex: SearchItem[] = [
    {
        title: 'Home',
        description: 'ELAM GLOBAL - Advanced Analytics for Investment Management',
        link: '/',
        category: 'Page'
    },
    {
        title: 'D.A.G.R. Product',
        description: 'Our flagship Data Analytics Governance & Reporting platform.',
        link: '/product',
        category: 'Product'
    },
    {
        title: 'Risk Solutions',
        description: 'Advanced risk analytics and monitoring capabilities.',
        link: '/solutions/risk',
        category: 'Solution'
    },
    {
        title: 'Operations & Supply Chain',
        description: 'Optimize operations and supply chain efficiency.',
        link: '/solutions',
        category: 'Solution'
    },
    {
        title: 'Revenue & Commercial',
        description: 'Drive revenue growth and commercial strategy.',
        link: '/solutions',
        category: 'Solution'
    },
    {
        title: 'People & Workforce',
        description: 'Workforce analytics and planning solutions.',
        link: '/solutions',
        category: 'Solution'
    },
    {
        title: 'ESG & Sustainability',
        description: 'Environmental, Social, and Governance analytics.',
        link: '/solutions',
        category: 'Solution'
    },
    {
        title: 'About Us',
        description: 'Learn more about ELAM GLOBAL and our mission.',
        link: '/about',
        category: 'Company'
    },
    {
        title: 'Contact',
        description: 'Get in touch with our team.',
        link: '/contact',
        category: 'Company'
    },
    {
        title: 'News',
        description: 'Latest updates and announcements.',
        link: '/news',
        category: 'Company'
    },
    {
        title: 'Investor Relations',
        description: 'Information for investors and stakeholders.',
        link: '/investor-relations',
        category: 'Company'
    },
    {
        title: 'Resources',
        description: 'Whitepapers, case studies, and documentation.',
        link: '/resources',
        category: 'Resources'
    },
    {
        title: 'Deep Learning for Drawdown Prediction',
        description: 'Whitepaper on equity market predictions.',
        link: '/resources',
        category: 'Resource'
    },
    {
        title: 'Adaptive Long-Short Investing',
        description: 'Whitepaper on AI risk awareness in investing.',
        link: '/resources',
        category: 'Resource'
    }
];
