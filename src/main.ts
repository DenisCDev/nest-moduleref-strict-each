import 'reflect-metadata';
import { Inject, Injectable, Module } from '@nestjs/common';
import { ModuleRef, NestFactory } from '@nestjs/core';

const TOKEN = 'TOKEN';

// Not exported: FeatureModule cannot inject it.
@Module({ providers: [{ provide: TOKEN, useValue: 'from OtherModule' }] })
class OtherModule {}

@Injectable()
class Finder {
  constructor(@Inject(ModuleRef) readonly moduleRef: ModuleRef) {}
}

@Module({
  imports: [OtherModule],
  providers: [Finder, { provide: TOKEN, useValue: 'from FeatureModule' }],
})
class FeatureModule {}

const app = await NestFactory.createApplicationContext(FeatureModule, {
  logger: false,
});
const { moduleRef } = app.get(Finder);

console.log('get(TOKEN)                         ', moduleRef.get(TOKEN));
console.log(
  'get(TOKEN, { strict: true, each: true })',
  moduleRef.get(TOKEN, { strict: true, each: true }),
);
console.log(
  'resolve(..., { strict: true, each: true })',
  await moduleRef.resolve(TOKEN, undefined, { strict: true, each: true }),
);
console.log('expected with strict: true           ', ['from FeatureModule']);

await app.close();
