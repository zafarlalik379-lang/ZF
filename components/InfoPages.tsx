import React from 'react';
import type { Page } from '../types';

interface InfoPagesProps {
    page: 'about' | 'terms' | 'privacy';
}

const content = {
    about: {
        title: "About ZF Image Expert",
        body: `
            <p class="mb-4 text-lg">ZF Image Expert is a state-of-the-art AI-powered creative suite designed to empower creators, marketers, and professionals alike. Our mission is to provide powerful, intuitive, and safe tools that push the boundaries of digital content creation.</p>
            <p class="mb-4">We leverage the cutting-edge capabilities of Google's Gemini API to deliver high-quality, reliable, and ethically-sound results for all your image generation and editing needs.</p>
            <h3 class="text-2xl font-bold mt-8 mb-3 text-primary">Our Commitment to Safety</h3>
            <p>We are deeply committed to providing a safe and responsible AI environment. Our tools are built with safety guardrails to prevent the generation of harmful, illegal, or explicit content. We believe in harnessing the power of AI for good, fostering creativity while upholding the highest ethical standards.</p>
        `
    },
    terms: {
        title: "Terms of Service",
        body: `
            <h3 class="text-2xl font-bold mb-3 text-primary">1. Acceptance of Terms</h3>
            <p class="mb-4">By accessing and using ZF Image Expert, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.</p>
            <h3 class="text-2xl font-bold mt-6 mb-3 text-primary">2. Responsible Use</h3>
            <p class="mb-4">You agree to use our services responsibly and legally. You will not use ZF Image Expert to create content that is unlawful, harmful, threatening, abusive, harassing, defamatory, vulgar, obscene, or invasive of another's privacy.</p>
            <h3 class="text-2xl font-bold mt-6 mb-3 text-primary">3. Content Ownership</h3>
            <p class="mb-4">You retain all rights to the input you provide to the services. The generated content is provided to you for your use, subject to your adherence to these terms. ZF Image Expert does not claim any ownership over the content you create.</p>
            <h3 class="text-2xl font-bold mt-6 mb-3 text-primary">4. Limitation of Liability</h3>
            <p>ZF Image Expert is provided "as is" without any warranties. We are not liable for any damages arising from the use of our service.</p>
        `
    },
    privacy: {
        title: "Privacy Policy",
        body: `
            <h3 class="text-2xl font-bold mb-3 text-primary">1. Information We Collect</h3>
            <p class="mb-4">We do not store your prompts or the content you generate on our servers. All interactions are processed in real-time and are not logged or retained by ZF Image Expert. Your API key is handled client-side and is sent directly to the Google Gemini API.</p>
            <h3 class="text-2xl font-bold mt-6 mb-3 text-primary">2. How We Use Information</h3>
            <p class="mb-4">Since we do not collect personal information, we do not use it for any purpose. Your data is your own.</p>
            <h3 class="text-2xl font-bold mt-6 mb-3 text-primary">3. Third-Party Services</h3>
            <p class="mb-4">Our service relies on the Google Gemini API. Your use of our service is also subject to Google's Privacy Policy and Terms of Service. We encourage you to review them.</p>
            <h3 class="text-2xl font-bold mt-6 mb-3 text-primary">4. Security</h3>
            <p>We take reasonable measures to protect the integrity of our service, but we cannot guarantee absolute security. You are responsible for securing your own API keys and data.</p>
        `
    }
};

const InfoPages: React.FC<InfoPagesProps> = ({ page }) => {
    const { title, body } = content[page];

    return (
        <div className="bg-surface/50 p-8 md:p-12 rounded-2xl text-text-secondary max-w-4xl mx-auto animate-fade-in border border-slate-800">
            <h1 className="text-4xl font-bold mb-8 text-text-primary">{title}</h1>
            <div className="prose prose-slate prose-invert max-w-none text-lg leading-relaxed" dangerouslySetInnerHTML={{ __html: body }} />
        </div>
    );
};

export default InfoPages;