const baseUrl = "http://localhost:8080"

const homePage = `${baseUrl}/api/home-page`

export const environment = {
    production: false,
    apisUrl: {
        homePageApisUrl: {
            hero: `${homePage}/hero`
        }
    }
};
