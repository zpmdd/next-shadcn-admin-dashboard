-- 100 行商品分别达到单价和数量上限时，整单总额需要 15 位整数。
ALTER TABLE orders ALTER COLUMN total TYPE numeric(18,2);
