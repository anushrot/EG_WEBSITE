import express from 'express';
import cors from 'cors';

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

app.post('/contact', (req, res) => {
    console.log('📧 Contact form submission received:');
    console.log(JSON.stringify(req.body, null, 2));

    // Simulate processing delay
    setTimeout(() => {
        res.json({
            message: 'Email sent successfully (MOCK)',
            messageId: 'mock-' + Date.now()
        });
    }, 1000);
});

app.listen(PORT, () => {
    console.log(`🚀 Mock API server running at http://localhost:${PORT}`);
    console.log(`📬 Ready to receive contact form submissions`);
});
