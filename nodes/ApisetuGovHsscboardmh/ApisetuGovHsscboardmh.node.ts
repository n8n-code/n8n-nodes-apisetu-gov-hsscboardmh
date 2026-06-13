import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { apIsDescription } from './resources/ap-is';

export class ApisetuGovHsscboardmh implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Apisetu Gov Hsscboardmh',
                name: 'N8nDevApisetuGovHsscboardmh',
                icon: { light: 'file:./apisetu-gov-hsscboardmh.svg', dark: 'file:./apisetu-gov-hsscboardmh.dark.svg' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'Maharashtra Board Class X and XII marksheets and certificates available in DigiLocker.',
                defaults: { name: 'Apisetu Gov Hsscboardmh' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevApisetuGovHsscboardmhApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "AP Is",
					"value": "AP Is",
					"description": ""
				}
			],
			"default": ""
		},
		...apIsDescription
                ],
        };
}
