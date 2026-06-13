import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class ApisetuGovHsscboardmhApi implements ICredentialType {
        name = 'N8nDevApisetuGovHsscboardmhApi';

        displayName = 'Apisetu Gov Hsscboardmh API';

        icon: Icon = { light: 'file:../nodes/ApisetuGovHsscboardmh/apisetu-gov-hsscboardmh.svg', dark: 'file:../nodes/ApisetuGovHsscboardmh/apisetu-gov-hsscboardmh.dark.svg' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: 'https://apisetu.gov.in/hsscboardmh/v3',
                        required: true,
                        placeholder: 'https://apisetu.gov.in/hsscboardmh/v3',
                        description: 'The base URL of your Apisetu Gov Hsscboardmh API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                'X-APISETU-APIKEY': '={{$credentials.apiKey}}',
                        },
                },
        };


}
