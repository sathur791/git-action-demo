const {add,multi} = require('/math');
test('adds 1 + 2 to equal 3', () => {
    expect(add(1, 2)).toBe(3);
});

test('adds 5 + 7 to equal 12', () => {
    expect(add(5, 7)).toBe(12);
});

test('multiple of 4 and 5 equals to 20',()=>{
    expect(multi(4,5)).toBe(20);
});

test('multiple of 5 and 6 equals to 30',()=>{
    expect(multi(5,6)).toBe(30);
});