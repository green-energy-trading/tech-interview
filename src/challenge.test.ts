/* eslint-disable testing-library/await-async-query */
import { SignatureRequest, SignatureService } from './challenge';

describe('SignatureService', () => {
  let service: SignatureService;

  beforeEach(() => {
    service = new SignatureService([
      new SignatureRequest('anyId', 'anyDocId'),
      new SignatureRequest('anotherId', 'anotherDocId'),
      new SignatureRequest('thirdId', 'anyDocId'),
    ]);
  });

  test('findById returns the matching request', () => {
    const found = service.findById('anyId');

    expect(found?.id).toBe('anyId');
    expect(found?.documentId).toBe('anyDocId');
  });

  test('findById returns undefined when no request matches', () => {
    expect(service.findById('missingId')).toBeUndefined();
  });

  test('findAllByDocumentId returns every request for the document', () => {
    const found = service.findAllByDocumentId('anyDocId');

    expect(found).toHaveLength(2);
    expect(found.map((req) => req.id)).toEqual(['anyId', 'thirdId']);
  });
});
