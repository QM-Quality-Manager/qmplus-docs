---
title: "Setting up Azure OAuth Application"
description: "Register an app in Microsoft Entra ID and match the directory, client and sign-in settings in QMPlus."
lead: "Register an app in Microsoft Entra ID and match the directory, client and sign-in settings in QMPlus."
date: 2020-10-06T08:48:57+00:00
lastmod: 2026-12-30
tags: ["Microsoft Entra ID", "OAuth", "Integrations"]
draft: false
images: []
menu:
  docs:
    parent: "references"
weight: 100
toc: true
---

> [Check single sign-on settings](../../userguide/connections/sso/) for the current QMPlus interface. For calendars, meetings or documents, see [Microsoft 365 integrations](../../userguide/connections/ms/).

## Azure Setup

Use an account that can register an application in the intended directory. The screenshots use the earlier name Azure Active Directory.

### Sign into the Azure portal

Navigate to the Azure portal at [portal.azure.com](https://portal.azure.com/) and sign in with your Azure account credentials.

### Open Microsoft Entra ID {#navigate-to-azure-active-directory}

{{< zoomableImage src="/images/oauth_azure/oauth_azure_1.png" caption="Selecting the App Registrations" width="1600" height="600px" zoom="3">}}

Open **Microsoft Entra ID** (previously Azure Active Directory). See [Microsoft’s app registration guide](https://learn.microsoft.com/en-us/entra/identity-platform/quickstart-register-app).

### Register a new application

{{< zoomableImage src="/images/oauth_azure/oauth_azure_2.png" caption="Creating a new Registration Application" width="1600" height="600px" zoom="3">}}

In Microsoft Entra ID, look for the "App registrations" link in the Manage section and click on it. Then, click on the "New registration" button at the top of the page.

{{< zoomableImage src="/images/oauth_azure/oauth_azure_3.png" caption="Filling in new Registration Form" width="1600" height="600px" zoom="3">}}

- Fill in the name for your application. This should be a name that easily identifies your application and its purpose.
- For the "Supported account types" option, choose who can use the application. This can be accounts in this organizational directory only (single tenant), accounts in any organizational directory (multi-tenant), or accounts in any organizational directory and personal Microsoft accounts (multi-tenant).
- For the "Redirect URI" option, enter the URL where users will be redirected after they have authenticated with Microsoft. Use the following url.

```text
https://qmplus.app/api/authentication/oauth/reply
```

Click on the "Register" button to create the application.

### Get the Application (client) ID and Directory (tenant) ID

{{< zoomableImage src="/images/oauth_azure/oauth_azure_4.png" caption="Select the Client ID and Tenant ID" width="1600" height="600px" zoom="3">}}

After registering the app, you will be redirected to the application dashboard. Here, you can find the Application (client) ID and Directory (tenant) ID. These will be used in your application to initiate the OAuth 2.0 flow. Keep them safe.

### Get the Authorization and Token endpoints

{{< zoomableImage src="/images/oauth_azure/oauth_azure_6.png" caption="Authorization and Token endpoints" width="1600" height="600px" zoom="3">}}

Click the `Endpoints` link to bring up the list of OAuth endpoints and copy the underlined Authorization and Token endpoints as they will be used to configure the Q OAuth settings.

### Create a client secret

{{< zoomableImage src="/images/oauth_azure/oauth_azure_7.png" caption="Create new client secret" width="1600" height="600px" zoom="3">}}

In the left-hand menu of your application dashboard, look for the "Certificates & secrets" link and click on it. Then, click on the "New client secret" button.

{{< zoomableImage src="/images/oauth_azure/oauth_azure_8.png" caption="Select secret name and set expiry date" width="1600" height="600px" zoom="3">}}

- Add a description for the secret.
- Choose an expiry period for the secret.

{{< zoomableImage src="/images/oauth_azure/oauth_azure_9.png" caption="Copy secret to clipboard" width="1600" height="600px" zoom="3">}}

Click on "Add". After the secret is created, make sure to copy the value and keep it safe. You won't be able to see it again.

### Setup API permissions

{{< zoomableImage src="/images/oauth_azure/oauth_azure_5.png" caption="Needed scopes for OAuth authentication" width="1600" height="600px" zoom="3">}}

In the left-hand menu of your application dashboard, look for the "API permissions" link and click on it. Here, you can set up permissions for Microsoft Graph or other APIs that your application will need to access.

Click on the "Add a permission" button to add new permissions. Follow the prompts to add the necessary permissions for your application.

### Configure API claims

{{< zoomableImage src="/images/oauth_azure/oauth_azure_12.png" caption="Add claims to JWT token" width="1600" height="600px" zoom="3">}}

You can add additional claims to the token returned by Oauth to Q allowing you to for example use `upn` to match against the `username` or `email` field in Q.

### Configure reply URLs

In the left-hand menu of your application dashboard, look for the "Authentication" link and click on it. Under the "Platform configurations" section, click on "Add a platform" and provide the redirect URIs your application will use after completing the OAuth process.

### (Optional) Enable ID tokens

If you're planning to authenticate users using OpenID Connect, under the "Authentication" section you can find the "Implicit grant and hybrid flows" section. Here, check the "ID tokens" checkbox.

Now, you have an Azure AD application configured to use OAuth 2.0. You can use the client ID, tenant ID, and client secret that you got from this process to initiate the OAuth 2.0 flow from your application. Make sure to follow the OAuth 2.0 authorization code flow in your application to get access tokens.

## Q Setup

OAuth SSO must be enabled for your account before you can proceed with the setup. Please contact sales at `post at qmplus.com` to get in touch about cost and availability for your plan.

### Navigate to Settings

{{< zoomableImage src="/images/oauth_azure/oauth_azure_11.png" caption="Select the OAuth settings" width="1600" height="600px" zoom="3">}}

Click on `Admin` in the menu on the left and then click `Preferences` to bring up the list of avilable platform preferences. Finally click `Integrations` to bring up the list of available integrations configured for you platform.

Clicking on the `OAuth` box will bring you to the `Q` configuration settings.

### Configuring OAuth settings

{{< zoomableImage src="/images/oauth_azure/oauth_azure_10.png" caption="Fill in details for OAuth authentication" width="1600" height="600px" zoom="3">}}

The following fields can be configured for an OAuth integration.

| Option | Values | Description |
| --- | --- | --- |
| `OAuth provider` | MICROSOFT | Select the Oauth provider to use for SSO |
| `Authorization endpoint` || The authorization code flow begins with the client directing the user to the /authorize endpoint. |
| `Token endpoint` || The /oauth/token endpoint is used by the application in order to get an access token or a refresh token . It is used by all flows except for the Implicit Flow because in that case an access token is issued directly. |
| `Duration` || Default time to live for created Token. |
| `ClientId` || The OAuth Client Id. |
| `TenantId` || The OAuth Tenant Id.|
| `Client Secret` || The OAuth Client Secret. |
| `Scopes`|| Oauth Scopes used when authorizing the Oauth flow. |
| `Principal Resolver` | MICROSOFT_GRAPH | What resolver to use to retrieve the user information from after an authentication flow. |
| `Claim Field` || Optional field. Set the name of the claim field you wish to use to identify the user when matching against the users in Q. |
| `Principle Field` || What field from the principle resolver to use to match Qm users against. Ex: userPrincipalName, [Microsoft Graph](https://learn.microsoft.com/en-us/graph/api/user-get?view=graph-rest-1.0&tabs=http) |
| `Application Principle Field` | USERNAME, EMAIL | What user field to use in Qm to match the Oauth user. We can use the username itself or the email address. |

> For `Scopes` make sure to enter the scope `User.Read` unless you have custom scopes defined which is out of scope for this tutorial.
