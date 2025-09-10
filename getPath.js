export function getPath(el){
    const path = [];

let element = el;
  while (element && element.nodeType === Node.ELEMENT_NODE) {
    let selector = '';

    if (element.id) {
      selector = `#${element.id}`;
      path.unshift(selector);
      break;
    } else {
      selector = element.tagName.toLowerCase();

    if (element.className) {
        const classes = element.className.split(/\s+/).join('.');
        selector += `.${classes}`;
      }

const parent = element.parentNode;

      if (parent) {
        const childElements = Array.from(parent.children).filter(child => child.tagName === element.tagName);
        if (childElements.length > 1) {
          const index = Array.from(parent.children).indexOf(element) + 1;
          selector += `:nth-child(${index})`;
        }
      }
      path.unshift(selector);
      element = element.parentNode;
    }
  }
  return path.join(' > ');
}
