import { Module } from '@nestjs/common'

import { ApiModule } from './modules/api/api.module'
import { PokemonModule } from './modules/rick-morty/pokemon.module'

@Module({
  imports: [ApiModule, PokemonModule],
})
export class AppModule {}

