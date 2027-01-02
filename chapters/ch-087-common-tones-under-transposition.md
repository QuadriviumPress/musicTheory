---
downloads:
  - file: ../exports/ch-087-common-tones-under-transposition.pdf
    title: Download lesson PDF
    static: true
title: "Common Tones under Transposition"
---

# Common Tones under Transposition

[Before you move on](#check-087)

```{tip} As you read
:class: qp-chapter

Predict which pitches survive a transposition, then compare the original and shifted collections.
```

We've already seen that the set class list can tell us some very interesting and important things about the intervallic properties of a set class and its complement.

It can also tell us how many common tones are retained when a set is transposed.  Here's how it works:

Each placeholder in the interval vector tells us how many of a particular interval class are in a given set class. For example, in the (027) set class shown below, all members of that class will have two interval class 5s and one interval class 2. 

*Those numbers also tell us how many common tones are retained when those sets are transposed by a member of that interval class*. That is, because there is a *1* in the second column, a pitch class set belonging to (027) will retain *1* common tone when transposed by either *T2* or *T10*. Because there is a *2* in the fifth column, it will retain *2* common tones when transposed by either *T5* or *T7*.

[![The second and fifth entries of the vector predict one and two shared tones respectively under the indicated transpositions.](../assets/graphics/postTonal/commonTonesUnderTransposition.png)](../assets/graphics/postTonal/commonTonesUnderTransposition.png)

You can see this explicitly below. I've taken four arbitrary members of (027)—show on the left—and transposed them in various ways. As indicated above, only *T2*, *T10*, *T5*, or *T7* will keep common tones. Any other transposition will have zero common tones.

[![Three pairs of sets illustrate transpositions that preserve one, two or no common tones.](../assets/graphics/postTonal/commonTonesUnderTransposition2.png)](../assets/graphics/postTonal/commonTonesUnderTransposition2.png)

If an interval class vector has a tritone, it will retain twice as many common tones under tritone transposition than is indicated in the vector. For example, the trichord (016) has an interval vector of <100011>. When transposed by *T6*, it will have 2—not 1—common tones.

(check-087)=
## Before you move on

How could you predict common tones before carrying out a transposition?

Next · [Twelve-Tone Theory — Basics](ch-088-twelve-tone-basics.md)
