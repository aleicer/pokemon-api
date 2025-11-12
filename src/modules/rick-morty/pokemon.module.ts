import { Module } from '@nestjs/common'
import { PokemonController } from './pokemon.controller'
import { PokemonService } from './pokemon.service'
import { ApiModule } from '../api/api.module'

@Module({
  imports: [ApiModule],
  controllers: [PokemonController],
  providers: [PokemonService],
})
export class PokemonModule {}
