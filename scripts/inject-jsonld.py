import sys

p = "public/index-clone.html"
s = open(p, encoding="utf-8").read()
jl = open("/tmp/jsonld-out.txt", encoding="utf-8").read()
s2 = s.replace("</head>", jl + "</head>", 1)
open(p, "w", encoding="utf-8").write(s2)
print("inserted" if jl in s2 else "FAIL")
print("count ld+json:", s2.count("application/ld+json"))
