import os
import re

print("=== AUDYT POPRAWEK - FINALNY ===")

with open('src/data/courseChapters.ts', 'r', encoding='utf-8') as f:
    c_text = f.read()

has_data_math_rn2 = 'data-math=\\"r(N - 2)\\"' in c_text
has_data_math_r98 = 'data-math=\\"r(98) = -0{,}65\\"' in c_text
has_data_math_rn3 = 'data-math=\\"r(N - 3)\\"' in c_text
has_data_math_t67 = 'data-math=\\"t(67{,}27)\\"' in c_text
has_data_math_t67_eq = 'data-math=\\"t(67{,}27) = 3{,}65\\"' in c_text

print(f"data-math=\\\"r(N - 2)\\\": {has_data_math_rn2}")
print(f"data-math=\\\"r(98) = -0{{,}}65\\\": {has_data_math_r98}")
print(f"data-math=\\\"r(N - 3)\\\": {has_data_math_rn3}")
print(f"data-math=\\\"t(67{{,}}27)\\\": {has_data_math_t67}")
print(f"data-math=\\\"t(67{{,}}27) = 3{{,}}65\\\": {has_data_math_t67_eq}")
