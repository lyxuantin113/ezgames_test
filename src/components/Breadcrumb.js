import Component from '../core/Component.js';

export default class Breadcrumb extends Component {
    render() {
        const { items = [] } = this.props;
        
        const htmlItems = items.map((item, index) => {
            const isLast = index === items.length - 1;
            if (isLast) {
                return `<span>${item.text}</span>`;
            } else {
                return `<a href="${item.link}">${item.text}</a> / `;
            }
        }).join('');

        return `
            <nav class="breadcrumb" aria-label="Breadcrumb">
                ${htmlItems}
            </nav>
        `;
    }
}
