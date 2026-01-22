# TestApp

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 21.1.0.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.


Setup instructions and SEO implementation

1. I created a project named test-app using ng new test app
2. I created 4 components in folder pages - page1,page2,page3,page4 Also created Header component which shows nav bar
3. Each pages displays welcome message
4. seo implementation - 3 services are used here
seo service for calling the api
seo Handler service -  Updates the document <title> and <meta> tags dynamically based on the current route
seo routing service - Subscribes to Angular Router’s NavigationEnd events
    Detects the current route and gets SEO data for that page
    Calls SeoHandlerService to update meta tags
User navigates to /page1 → SeoRoutingService triggers → Fetch SEO for page1 → SeoHandlerService updates meta tags.    

5. Angular version - 21 is used here
