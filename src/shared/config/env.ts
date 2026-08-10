console.log('ENV =>', process.env.NEXT_PUBLIC_API_URL);

export const env = {
    apiUrl:
        process.env.NEXT_PUBLIC_API_URL ??
        'https://jsonplaceholder.typicode.com',
};