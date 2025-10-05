class SuperChatbot extends APIChatbot {
    constructor() {
        super();
        this.additionalAPIs = {
            facts: 'https://uselessfacts.jsph.pl/random.json?language=en',
            catFacts: 'https://catfact.ninja/fact',
            dogImages: 'https://dog.ceo/api/breeds/image/random',
            bitcoin: 'https://api.coindesk.com/v1/bpi/currentprice.json'
        };
    }

    async processEnhancedMessage(message) {
        const lowerMessage = message.toLowerCase();

        // Bitcoin price
        if (lowerMessage.includes('bitcoin') || lowerMessage.includes('crypto')) {
            return await this.getBitcoinPrice();
        }

        // Fun facts
        if (lowerMessage.includes('fact') || lowerMessage.includes('interesting')) {
            return await this.getRandomFact();
        }

        // Cat facts
        if (lowerMessage.includes('cat')) {
            return await this.getCatFact();
        }

        // Dog images
        if (lowerMessage.includes('dog')) {
            return await this.getDogImage();
        }

        return await super.processMessageWithAPI(message);
    }

    async getBitcoinPrice() {
        try {
            const response = await fetch(this.additionalAPIs.bitcoin);
            const data = await response.json();
            const price = data.bpi.USD.rate;
            return `💰 Bitcoin Price: $${price} USD`;
        } catch (error) {
            return '💰 Could not fetch Bitcoin price at the moment.';
        }
    }

    async getRandomFact() {
        try {
            const response = await fetch(this.additionalAPIs.facts);
            const data = await response.json();
            return `📚 Fun Fact: ${data.text}`;
        } catch (error) {
            return '📚 Did you know? Honey never spoils. Archaeologists have found pots of honey in ancient Egyptian tombs that are over 3,000 years old and still perfectly good to eat!';
        }
    }

    async getCatFact() {
        try {
            const response = await fetch(this.additionalAPIs.catFacts);
            const data = await response.json();
            return `🐱 Cat Fact: ${data.fact}`;
        } catch (error) {
            return '🐱 Cats have five toes on their front paws, but only four on their back paws.';
        }
    }

    async getDogImage() {
        try {
            const response = await fetch(this.additionalAPIs.dogImages);
            const data = await response.json();
            return `🐶 Here's a random dog image: ${data.message}`;
        } catch (error) {
            return '🐶 Dogs are amazing companions!';
        }
    }
}