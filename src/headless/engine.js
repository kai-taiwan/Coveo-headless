import {buildSearchEngine} from '@coveo/headless';

export const engine = buildSearchEngine({
  configuration: {
    organizationId: 'pu7ptzbbyf643n7sjsyrckfkpga',
    accessToken: 'xxa44ec475-63b7-401c-83ef-aad3cee9382d',
	
	analytics: {
      originLevel1: 'default',
    },
	
    search: {
      searchHub: 'default',
    },
    preprocessRequest: (request) => {
      if (request.body) {
        const body = JSON.parse(request.body);
        body.fieldsToInclude = [
          'filename',
          'clickableuri',
          'pokemon_image',
          'pokemon_type',
          'pokemon_generation',
        ];
        request.body = JSON.stringify(body);
      }

      return request;
    },
  },
});