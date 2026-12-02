import type { AnimalTrackKind } from "@/data/animalTracks";

interface AnimalTrackIllustrationProps {
  animalName: string;
  kind: AnimalTrackKind;
  sizeCm: string | null;
}

function PawPrint({ claws = false, broad = false }: { claws?: boolean; broad?: boolean }) {
  return (
    <g fill="currentColor">
      <ellipse cx="60" cy="43" rx="13" ry="17" transform="rotate(-20 60 43)" />
      <ellipse cx="91" cy="32" rx="13" ry="18" transform="rotate(-7 91 32)" />
      <ellipse cx="124" cy="34" rx="13" ry="18" transform="rotate(7 124 34)" />
      <ellipse cx="153" cy="47" rx="12" ry="16" transform="rotate(20 153 47)" />
      <path d={broad ? "M50 111 Q47 91 65 79 Q76 69 92 76 Q107 68 123 76 Q139 70 152 85 Q166 99 158 116 Q149 133 127 129 Q108 125 96 132 Q75 137 61 128 Q52 123 50 111Z" : "M62 105 Q59 88 77 80 Q89 74 99 79 Q112 72 126 80 Q145 88 143 106 Q141 122 122 125 Q110 123 101 130 Q87 135 77 125 Q64 122 62 105Z"} />
      {claws ? (
        <g>
          <path d="M53 27 59 12 66 29Z" />
          <path d="M83 14 91 0 98 15Z" />
          <path d="M118 15 126 1 132 18Z" />
          <path d="M147 32 156 19 161 39Z" />
        </g>
      ) : null}
    </g>
  );
}

function TrackMark({ kind }: { kind: AnimalTrackKind }) {
  if (kind === "cat") return <PawPrint />;
  if (kind === "canine") return <PawPrint claws />;
  if (kind === "hyena") return <PawPrint claws broad />;

  if (kind === "hoof") {
    return (
      <g fill="currentColor">
        <path d="M54 22 Q69 20 85 34 L94 88 Q91 113 76 129 Q60 121 55 96 L48 43 Q47 30 54 22Z" />
        <path d="M107 34 Q122 20 137 22 Q144 30 143 43 L136 96 Q131 121 115 129 Q100 113 98 88Z" />
      </g>
    );
  }

  if (kind === "elephant") {
    return (
      <g fill="currentColor">
        <path d="M48 91 Q42 59 61 36 Q83 13 107 16 Q137 16 153 45 Q169 73 154 107 Q143 132 101 135 Q62 132 48 109Z" />
        <ellipse cx="63" cy="49" rx="7" ry="10" />
        <ellipse cx="83" cy="31" rx="7" ry="10" />
        <ellipse cx="107" cy="27" rx="7" ry="10" />
        <ellipse cx="131" cy="39" rx="7" ry="10" />
        <ellipse cx="148" cy="61" rx="7" ry="10" />
      </g>
    );
  }

  if (kind === "rhino") {
    return (
      <g fill="currentColor">
        <path d="M51 111 Q50 88 69 74 Q83 64 101 72 Q121 63 139 76 Q157 89 153 111 Q149 133 124 134 L78 132 Q55 131 51 111Z" />
        <ellipse cx="67" cy="49" rx="16" ry="23" transform="rotate(-24 67 49)" />
        <ellipse cx="102" cy="38" rx="15" ry="25" />
        <ellipse cx="137" cy="50" rx="16" ry="23" transform="rotate(24 137 50)" />
      </g>
    );
  }

  if (kind === "hippo") {
    return (
      <g fill="currentColor">
        <ellipse cx="101" cy="104" rx="48" ry="31" />
        <ellipse cx="61" cy="51" rx="15" ry="19" transform="rotate(-25 61 51)" />
        <ellipse cx="88" cy="38" rx="15" ry="20" transform="rotate(-8 88 38)" />
        <ellipse cx="117" cy="39" rx="15" ry="20" transform="rotate(8 117 39)" />
        <ellipse cx="143" cy="54" rx="15" ry="19" transform="rotate(24 143 54)" />
      </g>
    );
  }

  if (kind === "primate") {
    return (
      <g fill="currentColor">
        <path d="M65 92 Q64 76 78 73 L86 74 85 34 Q85 24 93 24 Q101 24 101 34 L102 69 109 68 109 20 Q109 10 117 10 Q125 10 125 20 L125 68 132 70 132 29 Q132 20 140 20 Q148 20 148 30 L147 77 Q163 69 168 81 Q173 93 160 105 L139 127 Q128 138 110 133 L83 119 Q69 112 65 92Z" />
        <path d="M70 82 Q57 73 51 81 Q45 90 55 101 L77 119 83 105Z" />
      </g>
    );
  }

  if (kind === "bird") {
    return (
      <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="11">
        <path d="M101 117 100 59 M100 72 60 37 M100 71 141 36 M100 93 66 111" />
        <path d="m59 37-14-12m14 12 2-17m-2 17 16-8m66-3 15-12m-15 12-1-18m1 18-17-7m-55 92-17 1m17-1-10 14" strokeWidth="5" />
      </g>
    );
  }

  if (kind === "snake") {
    return (
      <g fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="17">
        <path d="M70 16 C145 34 64 61 130 77 C174 88 111 112 81 133" />
        <path d="M81 16 C151 33 73 60 139 76 C181 87 121 111 91 133" opacity=".4" strokeWidth="4" />
      </g>
    );
  }

  if (kind === "tortoise") {
    return (
      <g fill="currentColor">
        <path d="M54 36 Q75 22 96 31 L99 49 Q77 55 57 51Z" />
        <path d="M105 31 Q128 22 148 36 L145 51 Q124 55 102 49Z" />
        <path d="M54 99 Q75 84 96 93 L99 112 Q77 118 57 114Z" />
        <path d="M105 93 Q128 84 148 99 L145 114 Q124 118 102 112Z" />
        <path d="M101 17 Q109 74 101 132" fill="none" stroke="currentColor" strokeDasharray="4 9" strokeLinecap="round" strokeWidth="5" />
      </g>
    );
  }

  if (kind === "reptile") {
    return (
      <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        <path d="M99 19 Q82 49 100 75 Q119 102 101 133" strokeDasharray="3 8" strokeWidth="5" />
        <path d="M81 48 54 34m27 14-9 27m47-28 27-16m-27 16 9 27M82 103 55 118m27-15-9-26m47 26 27 15m-27-15 9-27" strokeWidth="8" />
        <path d="m54 34-13-9m4 21-14 3m39 26-9 13m26-21 2 17m43-45 13-9m-4 21 14 3m-39 26 9 13m-26-21-2 17m-48 59-13 9m4-21-14-3m39-26-9-13m26 21-2-17m43 45 13 9m-4-21 14-3m-39-26 9-13m-26 21-2-17" strokeWidth="4" />
      </g>
    );
  }

  return <PawPrint broad />;
}

export function AnimalTrackIllustration({ animalName, kind, sizeCm }: AnimalTrackIllustrationProps) {
  return (
    <figure className="mt-2 overflow-hidden rounded-lg border border-border bg-background px-3 py-2 text-muted-foreground">
      <svg
        role="img"
        aria-label={`${animalName} spoor illustration${sizeCm ? `, approximately ${sizeCm}` : ""}`}
        viewBox="0 0 280 150"
        className="h-32 w-full"
      >
        <TrackMark kind={kind} />
        {sizeCm ? (
          <g fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M224 26v98m-5-7 5 7 5-7m-10-84 5-7 5 7" />
            <path d="M214 26h20M214 124h20" opacity=".55" />
          </g>
        ) : null}
        <text
          x="238"
          y="76"
          fill="currentColor"
          fontSize="12"
          textAnchor="middle"
          transform="rotate(-90 238 76)"
        >
          {sizeCm ?? "reference"}
        </text>
        <path d="M26 36v-14m0 0-5 7m5-7 5 7" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="2" />
      </svg>
      <figcaption className="text-center text-[10px] font-medium uppercase text-muted-foreground">
        Track shape · direction of travel ↑
      </figcaption>
    </figure>
  );
}