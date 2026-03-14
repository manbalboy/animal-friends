import { getAnimalById } from '../../src/data/localAnimalRepository';

describe('localAnimalRepository', () => {
  describe('getAnimalById', () => {
    it('존재하지 않는 ID를 조회하면 null을 반환한다', () => {
      expect(getAnimalById('missing-animal-id')).toBeNull();
    });
  });
});
