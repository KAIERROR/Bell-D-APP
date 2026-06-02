/// BELL AI spacing scale. See `BELL_SPACING_SYSTEM.md`.
class BellSpacing {
  BellSpacing._();
  static const double xs = 4;
  static const double sm = 8;
  static const double md = 12;
  static const double lg = 16;
  static const double xl = 20;
  static const double xxl = 24;
  static const double xxxl = 32;

  /// Page horizontal padding (matches Tailwind `px-6`).
  static const double pagePadding = 24;
}

class BellRadius {
  BellRadius._();
  static const double sm = 8;
  static const double md = 12;
  static const double lg = 16;
  static const double xl = 20;
  static const double xxl = 28; // hero card radius
  static const double pill = 999;
}
