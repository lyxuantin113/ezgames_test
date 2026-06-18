export default class Component {
    constructor(props = {}) {
        this.props = props;
        this.state = {};
        this.$el = null;
    }

    mount(container) {
        this.$el = container;
        this.renderToDOM();
    }

    renderToDOM() {
        if (this.$el) {
            this.$el.innerHTML = this.render();
            this.afterRender();
        }
    }

    // Set state and re-render
    setState(newState) {
        this.state = { ...this.state, ...newState };
        this.renderToDOM();
    }

    // Return HTML string
    render() {
        return ``;
    }

    // Lifecycle hook called after the HTML is injected into DOM
    afterRender() {}
}
