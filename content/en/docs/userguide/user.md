---
title: "Administrator/User"
description: "A user guide for working with users"
lead: "A user guide for working with users. We cover how to create and modify users."
date: 2020-10-06T08:48:57+00:00
lastmod: 2026-12-29
draft: false
images: []
menu:
  docs:
    parent: "tutorials"
weight: 6
toc: true
---

> Find an account, assign access or arrange cover in the [current Users guide](../users/).

This section deals with managing users in the system.

Clicking on the `Administrator/User` gives access to the list of users.

## User List
{{< zoomableImage src="/images/users/user_1.png" caption="User list overview" width="1600" height="600px">}}

The user list shows you all the available users in the system. In this view, you can choose between seeing the **Active**, **Inactive**, and **All** users.

The search field allows you to perform a free-text search to filter the users you currently see by first, middle, or last name, as well as email and phone number.

Clicking the filter button lets you narrow the search even more, as shown below.

{{< zoomableImage src="/images/users/user_13.png" caption="Filter users" width="1600" height="600px">}}

The options for filtering are as follows.

| Filter | Description |
| --- | --- |
| `Visibility` | Only show users in the `All departments`, `This department`, or `Only child departments` |
| `User type` | Show only users who have the specific user type |
| `Permission/Role` | Show all users who have a specific permission/role |

All these filters can be combined to limit the search even more.

{{< zoomableImage src="/images/users/user_12.png" caption="New workflow dialog" width="1600" height="600px">}}

## Create User

### General Settings

{{< zoomableImage src="/images/users/user_4.png" caption="New workflow dialog" width="1600" height="600px">}}

The create user dialog lets us create new users for the system, and specify their user types as well as custom permissions. Finally, we can adjust the notification settings.

The following are available.

| Field | Required | Description |
| --- | --- | --- |
| `Username` | **X** | The login username for the user (must be unique in the system) |
| `Password` | **X** | The user's password |
| `Confirm password` | **X** | Confirm the password in this field |
| `First name` | **X** | The first name of the user |
| `Middle name` |  | The middle name of the user |
| `Last name` | **X** | The last name of the user |
| `Language` | **X** | The user's preferred interface language |
| `Email` | **X** | The user's email |
| `Phone` |  | The user's phone number |
| `Comment` |  | Any commentary on the user, such as additional information about the user created. |

Once these fields are filled in, we have to assign at least one `department` and `user type` combination. Click on the `Types and Permissions` Tab.

### Avatar

We can modify the avatar for the user by clicking on the `avatar` circle. Options here are changing the background color, uploading an image, or capturing an image with the webcam.

{{< zoomableImage src="/images/users/user_10.png" caption="Choose color of avatar or upload/webcam" width="1600" height="600px">}}

Below, we can see the dialog where we can upload an image or use the webcam (requires the user to give permissions to access the camera).

{{< zoomableImage src="/images/users/user_11.png" caption="Upload image or take webcam snap" width="1600" height="600px">}}

Once you have uploaded an image or taken a photo with the webcam, you can adjust the capture area and set the result.

{{< zoomableImage src="/images/users/user_15.png" caption="Adjust avatar image" width="1600" height="600px">}}

### Department and User Types
{{< zoomableImage src="/images/users/user_5.png" caption="Department and user type view" width="1600" height="600px">}}

Every user needs at least one `department` and `user type` combination added to it. A user can have multiple combinations of
`department` and `user type`, but no duplicated roles.

> For example, an administrator might have two combinations.
>
> For the top department, they might be an `administrator`.
> At the same time, they are an `employee` in another department.

{{< zoomableImage src="/images/users/user_7.png" caption="Select department" width="1600" height="600px">}}

{{< zoomableImage src="/images/users/user_8.png" caption="Select user type" width="1600" height="600px">}}

The effect of having multiple combinations of `department` and `user type` will lead to a dialog when logging in, allowing you to pick which combination
you are going to log in as.

{{< zoomableImage src="/images/users/user_14.png" caption="Change department and user type" width="1600" height="600px">}}

You also get access to changing your department/user type combination in a pull-down menu on the top right. Clicking on one of the combinations will change your view
of the application, allowing you to switch from, for example, an `employee` view of the organization to an `administrator` view.

### Custom Permissions/Roles

{{< zoomableImage src="/images/users/user_9.png" caption="Custom permissions/Roles" width="1600" height="600px">}}

Besides setting combinations of `department` and `user type`, you can also add user-specific permissions/roles. This allows you to control the permissions of a specific user in a fine-grained manner, using the user type as a starting point.

### Notifications

{{< zoomableImage src="/images/users/user_6.png" caption="Notification Tab" width="1600" height="600px">}}

In the Notifications tab, you can set the notification settings for the user.

## User Substitutions

### List View

{{< zoomableImage src="/images/users/user_2.png" caption="Substitutes list" width="1600" height="600px">}}

The `User Substitutions` tab allows us to create `substitutions` for employees, enabling us to delegate responsibility to other users for a specific amount of time.

> Substitutions can be used to delegate responsibilities in cases such as vacation, medical leave, or parental leave.

As seen from the listing, we get a complete list of the substitutions.

This lets us know the `person` being substituted, who is substituting the person, what combination of `department` and `user type` the substitution applies to, and finally the duration of the substitution.

> If we decide to delete a substitution entry, we have two scenarios.
> 
> 1. If the period is not active, the whole substitution is deleted.
> 2. If we are already in the substitution period, it's cut short (end date is modified to the current date and time).

### Create Substitute

{{< zoomableImage src="/images/users/user_3.png" caption="New workflow dialog" width="1600" height="600px">}}

We can create substitutions of a user by another easily. First, select the user to be substituted. This will then show you their list of `department` and `user type`. Pick which combination you wish to substitute. Then select the `substituting` user and set the period the `substitution` is in effect. Finally, click `Save` to create the substitution rule.

> A `substituting` user will now see the additional `department` and `user type` combination show up in the list of available options when logging in.
>
> Data routed to the original user will now also be routed to the `substitute` user instead of the original user.