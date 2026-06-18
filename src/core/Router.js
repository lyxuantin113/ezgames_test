export default class Router {
    constructor(routes = [], renderContainerId = 'app') {
        this.routes = routes;
        this.renderContainer = document.getElementById(renderContainerId);
        
        // Listen to hash changes
        window.addEventListener('hashchange', () => this.navigate());
        // Listen to load to handle the initial route
        window.addEventListener('load', () => this.navigate());
    }

    addRoute(path, ComponentClass) {
        this.routes.push({ path, ComponentClass });
    }

    navigate() {
        // Get the current hash, default to '/'
        let fullPath = window.location.hash.slice(1).toLowerCase() || '/';
        
        // Strip query string for matching
        let path = fullPath.split('?')[0];
        
        // Simple route matching
        let route = this.routes.find(r => r.path === path);

        // Dynamic route
        let params = {};
        if (!route) {
            for (let r of this.routes) {
                const routeParts = r.path.split('/');
                const pathParts = path.split('/');
                
                if (routeParts.length === pathParts.length) {
                    let match = true;
                    for (let i = 0; i < routeParts.length; i++) {
                        if (routeParts[i].startsWith(':')) {
                            const paramName = routeParts[i].substring(1);
                            params[paramName] = pathParts[i];
                        } else if (routeParts[i] !== pathParts[i]) {
                            match = false;
                            break;
                        }
                    }
                    if (match) {
                        route = r;
                        break;
                    }
                }
            }
        }

        // 404 Fallback
        if (!route) {
            this.renderContainer.innerHTML = '<h2>404 - Page Not Found</h2><a href="#/">Go Home</a>';
            return;
        }

        // Render the matched component
        const componentInstance = new route.ComponentClass(params);
        
        // Mount it directly into the container
        componentInstance.mount(this.renderContainer);
    }
}
