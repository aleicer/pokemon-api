import { Injectable } from '@nestjs/common'

import { ApiService } from '../api/api.service'

@Injectable()
export class PokemonService {
  constructor (private apiService: ApiService) {}

  getInfo (): any {
    return this.apiService.getApiInfo()
  }
}
