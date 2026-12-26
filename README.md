# Conscious.

> A fight against the algorithm.

Take control of your awareness, focus and consumption against content by algorithms designed to subconsciously steal your attention.

More than just a limiter,
with intent-based browsing, category-limits and much more.

# Features

## Intent-based browsing

* Conscious requires you to declare your intent by clicking any of the tiles displayed based on "Category" or "App" you want to use from a minimal UI

* Selecting an option only allows the necessary features and completely restricts others, so there's no way to get distracted or do any other thing

* Directly visiting intent-configured site also triggers the same but with app already selected, and you have to select the intent.

<b>Example</b> :
  * Conscious [App tiles] > Facebook > Friend requests
    * Opens friend requests and you cannot use anything else, there is only option to go back and consciously select your next intent.
  * Conscious [App tiles] > Instagram > Messages
    * Opens instagram messages in a way you cannot use anything outside of that option.
  * So, if you WANT to browse short form content / other things, you have to click the intent to watch short form content, which would then count towards the limit
  * Conscious [Category tiles] > Learning
    * Can only open a few specific sites
    * Content restricted to learning materials only
    ( based on a small classifier )
    * 3 Modes
      * Fully restrict other content
      * Warn of content
      * Allow all (phrase required; time bound w/cooldown)
    * Mark content misflagged -> added to the classifier next time to make less mistakes

Check out the full intent list on [intent.md](docs/intent.md)

## Cross limits / Category based limits

* Cross limits are applied across sites with category based limits
* So, a facebook reel WILL add to the limit the same way as instagram reel does, and same for youtube shorts, because they lie under the same "Short form content" category.
* You can also add multiple site-based or content-based limits in category limits.
* You can create / edit categories and add different sections on it.

Check out [default_categories.md](docs/default_categories.md)

## Site based limits

* These exist as normal site limiter, you can only use X hours of Y site, etc.

Check out [default_site_limits.md](docs/default_site_limits.md)

## Stacked Limits

* You can stack limits, for example :
  * 6 hrs/week & 2 hrs/day & 10 mins/hr
  * The closest limit will be exhausted first and limited.

## Bypassing Limits
* There is no way to bypass time limits without disabling Conscious by typing in the initial phrase from setup.
* This is because allowing temporary bypass of limits goes against the principles of being conscious and may form a habit of unconsciously bypassing limits.

* However, unrestricted access to the full site is allowed if the time limits allow, after typing in the phrase included in setup for a limited time period with a cooldown

## Disabling Conscious
* You can disable conscious and it's limits by going to the settings and disabling it by typing the phrase included in setup.
* If you forgot this phrase, you can easily reset it from settings, this is not a password, but a way to enforce friction in the process.
* Once conscious is disabled, it cannot be re-enabled within the next 3 hours. this is to discourage periodic disabling of conscious and escaping the limits which defeats it's original purpose.

## Strict Mode
* Strict mode in conscious with an intent of your work/purpose only allows relevant content, completely disabling or restricting other unnecessary sites, contents, etc.