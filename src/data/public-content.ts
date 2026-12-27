
export const publicImages = {
    hero: "https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=2400&q=90",
    laboratory: "https://images.unsplash.com/photo-1582719471384-894fbb16e074?auto=format&fit=crop&w=1800&q=85",
    scientist: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1800&q=85",
    microscope: "https://images.unsplash.com/photo-1530026405186-ed1f139313f8?auto=format&fit=crop&w=1600&q=85",
    samples: "https://images.unsplash.com/photo-1615461066841-6116e61058f4?auto=format&fit=crop&w=1600&q=85",
    research: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1600&q=85",
    equipment: "https://images.unsplash.com/photo-1581093458791-9d42e3c7d7a2?auto=format&fit=crop&w=1600&q=85",
    consultation: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1600&q=85",
    healthcare: "https://images.unsplash.com/photo-1571772996211-2f02974b3f6c?auto=format&fit=crop&w=1600&q=85",
    team: "https://images.unsplash.com/photo-1551601651-2a8555f1a136?auto=format&fit=crop&w=1600&q=85",
};

export const serviceCategories = [
    {
        slug: "clinical-pathology",
        title: "Clinical Pathology",
        description: "A category for laboratory investigations supporting clinical assessment.",
        icon: "microscope",
        image: publicImages.microscope,
    },
    {
        slug: "haematology",
        title: "Haematology",
        description: "Laboratory investigations involving blood and related components.",
        icon: "droplets",
        image: publicImages.samples,
    },
    {
        slug: "biochemistry",
        title: "Clinical Biochemistry",
        description: "Laboratory analysis of biochemical markers and body chemistry.",
        icon: "activity",
        image: publicImages.equipment,
    },
    {
        slug: "microbiology",
        title: "Microbiology",
        description: "Laboratory investigations involving microorganisms.",
        icon: "dna",
        image: publicImages.research,
    },
    {
        slug: "serology-immunology",
        title: "Serology & Immunology",
        description: "A category for immune-system and serological investigations.",
        icon: "shield-check",
        image: publicImages.scientist,
    },
    {
        slug: "urinalysis",
        title: "Urinalysis",
        description: "Laboratory examination of urine specimens.",
        icon: "test-tube",
        image: publicImages.laboratory,
    },
];

export const faqs = [
    {
        question: "How can I request a laboratory test?",
        answer: "You can explore the test directory and use the booking request page. Available tests and appointment options must be confirmed by the centre.",
    },
    {
        question: "Do I need to prepare before a test?",
        answer: "Preparation depends on the specific investigation. Follow only the instructions provided by the laboratory or your qualified healthcare professional.",
    },
    {
        question: "How can I access my laboratory report?",
        answer: "The planned patient portal will provide secure access to reports after identity verification and report publication.",
    },
    {
        question: "Can I request home sample collection?",
        answer: "Home collection availability has not yet been confirmed. Please contact the centre before relying on this service.",
    },
    {
        question: "How do I know when my report is ready?",
        answer: "The planned patient portal will show report status. Notification options will depend on the centre's configured communication services.",
    },
];

export const processSteps = [
    {
        number: "01",
        title: "Explore your test",
        description: "Find information about available investigations and their requirements.",
    },
    {
        number: "02",
        title: "Request an appointment",
        description: "Submit your appointment request for confirmation by the centre.",
    },
    {
        number: "03",
        title: "Sample registration",
        description: "Your sample is identified and registered through the laboratory workflow.",
    },
    {
        number: "04",
        title: "Laboratory processing",
        description: "The laboratory processes the sample according to its approved procedures.",
    },
    {
        number: "05",
        title: "Result verification",
        description: "Results go through the required authorized review and verification process.",
    },
    {
        number: "06",
        title: "Secure report access",
        description: "Access your report through an authorized and secure delivery channel.",
    },
];

export const serviceDetails = serviceCategories.map((service) => ({
    ...service,
    availability: "Subject to confirmation by the laboratory",
    note: "This category is a proposed website catalogue entry, not confirmation that the centre currently performs these investigations.",
}));
