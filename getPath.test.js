import { getPath } from './getPath';

describe('getPath', () => {
  let container;

  beforeEach(() => {
    document.body.innerHTML = `
      <div id="wrap">
        <ul class="list">
          <li class="item">1</li>
          <li class="item">2</li>
          <li class="item special">3</li>
        </ul>
        <div class="box">
          <p class="text">Hello</p>
          <p>Hello world</p>
        </div>
      </div>
    `;
    container = document.getElementById('wrap');
  });

  it('should return a selector by id if it exists', () => {
    const el = container;
    expect(getPath(el)).toBe('#wrap');
  });

  it('should return the full path to the element without id', () => {
    const el = container.querySelector('.list .item');
    const path = getPath(el);
    expect(path).toBe('#wrap > ul.list > li.item:nth-child(1)');
  });

  it('should correctly account for :nth-child for identical tags', () => {
    const el = container.querySelector('.list .item.special');
    const path = getPath(el);
    expect(path).toBe('#wrap > ul.list > li.item.special:nth-child(3)');
  });

  it('should correctly collect the path for a nested element without id', () => {
    const el = container.querySelector('.box .text');
    const path = getPath(el);
    expect(path).toBe('#wrap > div.box > p.text:nth-child(1)');
  });

  it('should correctly collect the path if the element has no classes and id', () => {
    const el = container.querySelector('.box p:nth-child(2)');
    const path = getPath(el);
    expect(path).toBe('#wrap > div.box > p:nth-child(2)');
  });
});
