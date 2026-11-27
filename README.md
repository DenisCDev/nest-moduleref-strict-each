# ModuleRef ignores `strict` when `each` is true

Reproduction for `@nestjs/core@12.6.3`.

```sh
npm install
npm start
```

Output:

```
get(TOKEN)                          from FeatureModule
get(TOKEN, { strict: true, each: true }) [ 'from FeatureModule', 'from OtherModule' ]
resolve(..., { strict: true, each: true }) [ 'from FeatureModule', 'from OtherModule' ]
expected with strict: true            [ 'from FeatureModule' ]
```

`OtherModule` does not export `TOKEN`, yet a strict lookup from `FeatureModule` returns it.
