class Circle {
    constructor(radius) {
        this.radius = radius;
    }

    get getRadius() {
        return this.radius;
    }

    set setRadius(r) {
        this.radius = r;
    }

    get diameter() {
        return this.radius * 2;
    }

    area() {
        return Math.PI * this.radius ** 2;
    }

    length() {
        return 2 * Math.PI * this.radius;
    }
}

class CssClass {
    constructor(className) { this.className = className; this.styles = []; }
    setStyle(prop, value) {
        let i = this.styles.findIndex(s => s.startsWith(prop + ":"));
        if (i !== -1) this.styles[i] = `${prop}: ${value}`;
        else this.styles.push(`${prop}: ${value}`);
    }
    removeStyle(prop) { this.styles = this.styles.filter(s => !s.startsWith(prop + ":")); }
    getCss() { return `.${this.className} {\n    ${this.styles.join(";\n    ")};\n}`; }
}

class HtmlElement {
    constructor(tag, self = false, text = "") {
        this.tag = tag;
        this.self = self;
        this.text = text;
        this.attributes = [];
        this.styles = [];
        this.children = [];
    }
    setAttr(name, value) { this.attributes.push(`${name}="${value}"`); }
    setStyle(name, value) { this.styles.push(`${name}: ${value}`); }
    appendChild(elem) { this.children.push(elem); }
    prependChild(elem) { this.children.unshift(elem); }
    getHtml() {
        let attrs = this.attributes.length ? " " + this.attributes.join(" ") : "";
        let style = this.styles.length ? ` style="${this.styles.join("; ")}"` : "";
        let open = `<${this.tag}${attrs}${style}>`;
        if (this.self) return open;
        let inside = this.text;
        for (let el of this.children) inside += el.getHtml();
        return `${open}${inside}</${this.tag}>`;
    }
}

class HtmlBlock {
    constructor() { this.styles = []; this.root = null; }
    addStyle(css) { this.styles.push(css); }
    setRoot(elem) { this.root = elem; }
    getCode() {
        let css = "<style>\n";
        for (let s of this.styles) css += s.getCss() + "\n";
        css += "</style>\n";
        return css + this.root.getHtml();
    }
}

const c = new Circle(5);
alert(`Радіус: ${c.getRadius}`);
alert(`Діаметр: ${c.diameter}`);
alert(`Площа: ${c.area().toFixed(2)}`);
alert(`Довжина кола: ${c.length().toFixed(2)}`);
c.setRadius = 10;
alert(`Після зміни радіуса: ${c.getRadius}, діаметр: ${c.diameter}`);

let wrap = new CssClass("wrap");
wrap.setStyle("display", "flex");
let block = new CssClass("block");
block.setStyle("width", "300px");
block.setStyle("margin", "10px");
let imgClass = new CssClass("img");
imgClass.setStyle("width", "100%");
let textClass = new CssClass("text");
textClass.setStyle("text-align", "justify");

let wrapper = new HtmlElement("div");
wrapper.setAttr("id", "wrapper");
wrapper.setAttr("class", "wrap");

function makeBlock() {
    let div = new HtmlElement("div");
    div.setAttr("class", "block");

    let h = new HtmlElement("h3", false, "What is Lorem Ipsum?");
    let img = new HtmlElement("img", true);
    img.setAttr("class", "img");
    img.setAttr("src", "lipsum.jpg");
    img.setAttr("alt", "Lorem Ipsum");

    let p = new HtmlElement("p");
    p.setAttr("class", "text");
    p.text = "Lorem Ipsum is simply dummy text of the printing and typesetting industry.";
    let a = new HtmlElement("a", false, "More...");
    a.setAttr("href", "https://www.lipsum.com/");
    a.setAttr("target", "_blank");
    p.appendChild(a);

    div.appendChild(h);
    div.appendChild(img);
    div.appendChild(p);

    return div;
}

wrapper.appendChild(makeBlock());
wrapper.appendChild(makeBlock());

let htmlBlock = new HtmlBlock();
htmlBlock.addStyle(wrap);
htmlBlock.addStyle(block);
htmlBlock.addStyle(imgClass);
htmlBlock.addStyle(textClass);
htmlBlock.setRoot(wrapper);

document.write(htmlBlock.getCode());
