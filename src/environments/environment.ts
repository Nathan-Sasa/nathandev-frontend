const baseUrl = ""

const homePage = `${baseUrl}/api/home-page`

export const environment = {
    production: true,
    apisUrl: {
        homePageApisUrl: {
            hero: `${homePage}/hero`
        }
    }
};
